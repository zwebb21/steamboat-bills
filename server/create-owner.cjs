const readline = require("node:readline");
const argon2 = require("argon2");
const pool = require("./db.cjs");

function ask(question) {
  const prompt = readline.createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => prompt.question(question, (answer) => {
    prompt.close();
    resolve(answer);
  }));
}

function askHidden(question) {
  return new Promise((resolve, reject) => {
    if (!process.stdin.isTTY) {
      reject(new Error("Run this script in a terminal so the password can be hidden."));
      return;
    }

    process.stdout.write(question);
    process.stdin.setRawMode(true);
    process.stdin.setEncoding("utf8");
    process.stdin.resume();

    let answer = "";
    function onData(character) {
      if (character === "\u0003") {
        cleanup();
        reject(new Error("Cancelled."));
      } else if (character === "\r" || character === "\n") {
        cleanup();
        process.stdout.write("\n");
        resolve(answer);
      } else if (character === "\u007f" || character === "\b") {
        answer = answer.slice(0, -1);
      } else {
        answer += character;
      }
    }

    function cleanup() {
      process.stdin.off("data", onData);
      process.stdin.setRawMode(false);
      process.stdin.pause();
    }

    process.stdin.on("data", onData);
  });
}

async function createOwner() {
  try {
    const name = (await ask("Owner name: ")).trim();
    const email = (await ask("Owner email: ")).trim().toLowerCase();

    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error("Enter a name and a valid email address.");
    }

    const password = await askHidden("Owner password (12+ characters): ");
    if (password.length < 12) {
      throw new Error("Use a password with at least 12 characters.");
    }

    const confirmation = await askHidden("Confirm password: ");
    if (password !== confirmation) {
      throw new Error("The passwords did not match.");
    }

    // Argon2id turns the password into a one-way hash before it reaches PostgreSQL.
    const passwordHash = await argon2.hash(password, { type: argon2.argon2id });

    // Return safe account fields only; password_hash is deliberately omitted.
    const result = await pool.query(
      `INSERT INTO staff (name, email, password_hash, role)
       VALUES ($1, $2, $3, 'owner')
       RETURNING id, name, email, role, is_active, created_at`,
      [name, email, passwordHash],
    );

    console.log("Test owner created:", result.rows[0]);
  } catch (error) {
    if (error.code === "23505") {
      console.error("An account with that email already exists.");
    } else {
      console.error(error.message);
    }
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

createOwner();
