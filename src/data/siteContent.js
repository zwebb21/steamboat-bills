
import billPhoto from "../assets/profiles/bill.png";
import chefPhoto from "../assets/profiles/woman.png";
import enginerPhoto from "../assets/profiles/man.png";

const siteContent = {
    hero: {
      eyebrow: "Real Authentic Seafood",
      title: "Steamboat Bill's on the Lake",
      description: "",
      primaryCta: "See Our Menu",
      secondaryCta: "Order Online"
    },
    
    quickActions: [
      {
        title: "See Our Menu",
        description: "Explore our seafood favorites.",
        link: "/menu"
      },
      {
        title: "Order Online",
        description: "Place your order online.",
        link: "https://order.online/en-US/store/steamboat-bill%27s-%28martin-luther-king-hwy%29-lake-charles-712727?utm_source=chatgpt.com"
      },
      {
        title: "Delivery",
        description: "Get Steamboat Bill's delivered.",
        link: "#"
      },
      {
        title: "Call to Order",
        description: "337-494-1070",
        link: "tel:3374941070"
      }
    ],
    
    featuredFood: [
        {
          name: "Pistolette - Shrimp or Crawfish",
          description:
            "A Local Favorite! Lightly Fried Roll Loaded With Your Choice of Étouffée",
          price: "$2.99",
          category: "Appetizers"
        },
      
        {
          name: "Étouffée",
          description:
            "Thick Cajun Gravy Made From A Butter Roux With Louisiana Herbs And Spices. Served Over Rice.",
          price: "From $6.99",
          category: "Cajun Cooking"
        },
      
        {
          name: "Captain's Platter",
          description:
            "Fish Filet, Medium Shrimp, Oysters, Stuffed Crab, and Stuffed Shrimp. Served with Fries, Coleslaw and a Louisiana Roll.",
          price: "$34.99",
          category: "Cajun Fried Dinners"
        },
      
        {
          name: "Boiled Crawfish",
          description:
            "Seasonal, February to mid-June is the prime time to find fresh, live crawfish.",
          price: "Market Price",
          category: "Boiled Seafood"
        }
      ],
    
      story: {
        title: "Our History",
      
        excerpt:
          "In 1982, Kathi Bonamici Vidrine and her three daughters found themselves in the coastal community of Lake Charles, Louisiana, through an act of unexpected fate.",
      
        link: "/story",
      

        //sections is an array for all the paragraphs on each story section 
        sections: [
          {
            eyebrow: "The Beginning · 1982",
            title: "A Dream Born From Unexpected Fate",
            paragraphs: [
              "In 1982, Kathi Bonamici Vidrine and her three daughters found themselves in the coastal community of Lake Charles, Louisiana, through an act of unexpected fate.",
      
              "With very little money, no friends or family in the area, and a strong will for survival, Kathi developed an unrelenting dream for success.",
      
              "She recognized being an entrepreneur was God's calling in her life, even though she had very little know-how in the business. She was sure her passion and work ethic would supersede[...]"
            ]
          },
      
          {
            eyebrow: "The Shrimp Lady",
            title: "From The Roadside To The Community",
            paragraphs: [
              "Kathi took a chance and began her journey as a businesswoman in the shrimping industry, first in Leesville, Louisiana.",
      
              "Because Leesville was known for being friendly to peddlers, she commuted there daily to sell her shrimp supply on the side of the road.",
      
              "Her bubbly personality, integrity, and genuine love for humanity won her the respect of the public.",
      
              "\"Kathi, the Shrimp Lady\" had become a staple in the business community."
            ]
          },
      
          {
            eyebrow: "Growing The Business",
            title: "A Family Business Takes Shape",
            paragraphs: [
              "As her reputation grew stronger, her business followed suit. She enlisted the support of her brother Billy Bonamici to help manage the overwhelming growth.",
      
              "To supply the demand, they purchased a shrimp dock and purchasing plant in Hackberry, Louisiana.",
      
              "Napoleonic Law and restrictions plagued the growing business, eventually landing her before the Supreme Court. To the delight of the community, she emerged victorious."
            ]
          },
      
          {
            eyebrow: "Kathi & Bill",
            title: "Building Steamboat Bill's",
            paragraphs: [
              "Years later, William \"Bill\" Vidrine, a local fisherman, joined Kathi in her journey.",
      
              "Being a leader in the seafood industry, Bill used his experience and knowledge of the business to accelerate the growth of Steamboat Bill's Seafood Market.",
      
              "Later, they opened two Steamboat Bill's locations in Lake Charles, Louisiana — on Lakeshore Drive and Martin Luther King Hwy."
            ]
          },
      
          {
            eyebrow: "The Legacy",
            title: "A Roadside Dream That Became A Tradition",
            paragraphs: [
              "Sticking to a firm business model, working long hours, and focusing on delivering a quality product, Kathi and Bill were unknowingly creating a brand that has withstood the test of[...]",
      
              "The success of Steamboat Bill's is credited to God, our loyal customers, our hard-working staff, the founding family, and most importantly the roadside peddler's dream of Kathi Bon[...]",
      
              "With the support of everyone involved in the journey, Steamboat Bill's has gained the reputation that it maintains in the restaurant industry.",
      
              "With multiple locations emerging throughout the South, the growth of the franchise is being realized. The excitement is overwhelming and the possibilities are endless."
            ],
      
            closing: {
              heading: "With much ❤️",
              text: "— The Steamboat Bill's Family"
            }
          }
        ]
      },
    
    catering: {
      title: "Catering",
      description: "",
      link: "/catering"
    },
    
    reviews: [],
    
    location: {
      address: "1004 North Lakeshore Dr.",
      city: "Lake Charles, LA",
      phone: "337-494-1070",
      hours: {
        sundayThursday: "10:30 AM - 9 PM",
        fridaySaturday: "10:30 AM - 10 PM"
      }
    },
    

    mailingList: {
      title: "Join Our Mailing List",
      description:
        "Get updates, specials, and news from Steamboat Bill's.",
      formUrl:
        "https://docs.google.com/forms/d/e/1FAIpQLSf-jjkUW5G8RLH9j01lJmlCj49gySlY_lctFMxA1TnrzQugrQ/viewform?usp=publish-editor",
    },


    profiles:{
      title: "Meet Our Team",
      description: "Get to know the people behind Steamboat Bill's.",
      members: [
        {
          image: enginerPhoto,
          name: "Zarius Webb",
          role: "Software Engineer",
        },
        {
          image:billPhoto,
          name: "William 'Bill' Vidrine",
          role: "Founder",
        },
        {
          image: chefPhoto,
          name: "Chef Boy Ardee",
          role: "Head Chef",
        }
      ]
    },

  };
  
  export default siteContent;
