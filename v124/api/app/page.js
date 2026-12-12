
// "use client";

// export default function Home() {
//   let data = {
//     name: "Vinay",
//     role: "coder",
//   };

//   const btnhandle = async () => {
//     let a = await fetch("/api/add", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(data),
//     });

//     let res = await a.json();
//     console.log(res);
//   };

//   return (
//     <div>
//       <h1>Welcome Next.js API</h1>
//       <button onClick={btnhandle}>Click Me</button>
//     </div>
//   );
// }



"use client";

export default function Home() {

  const getUsers = async () => {
    const response = await fetch("/api/users");

    const result = await response.json();

    console.log(result);
  };

  return (
    <div>
      <h1>Next.js GET API</h1>

      <button onClick={getUsers}>
        Get Users
      </button>
    </div>
  );
}
