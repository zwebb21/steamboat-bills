import react from "react";
import styles from "./test.module.css";

function Test({ member }) {
  return (
    <>
      <div className={styles.card}>
        <img
          className={styles.photo}
          src={member.image}
          alt={member.name}
          style={{ width: "100%" }}
        />
        <div className={styles.container}>
          <h4>
            {/* write the name with jsx .sweet */}
            <b>{member.name}</b>
          </h4>
          <p>{member.role}</p>
        </div>
      </div>
    </>
  );
}
export default Test;
