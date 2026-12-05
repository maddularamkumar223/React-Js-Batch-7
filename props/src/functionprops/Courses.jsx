import DisplayData from "../compoents/DisplayData";

let Courses = () => {
  let coursesData = [
    {
      name: "Python Full Stack",
      price: 25000,
      rating: 3.5,
    },
    {
      name: "Java Full Stack",
      price: 30000,
      rating: 5,
    },
    {
      name: "Data Science",
      price: 27000,
      rating: 4.5,
    },
    {
      name: "FDE",
      price: 80000,
      rating: 5,
    },
    {
      name: "React Js",
      price: 5000,
      rating: 2,
    },
  ];
  //   return (
  //     <>
  //       {coursesData.map((product) => {
  //         return (
  //           <article>
  //             <h2>Course name: {product.name}</h2>
  //             <p>Course Price: {product.price}</p>
  //             <p>Course Rating: {product.rating}</p>
  //           </article>
  //         );
  //       })}
  //     </>
  //   );
  return <DisplayData data={coursesData} displayName={"Course"} />;
};
export default Courses;
