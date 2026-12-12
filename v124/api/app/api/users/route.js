
export async function GET() {
  const users = [
    {
      id: 1,
      name: "Vinay",
      role: "Developer"
    },
    {
      id: 2,
      name: "Rahul",
      role: "Designer"
    },
    {
      id: 3,
      name: "Aman",
      role: "Coder"
    }
  ];

  return Response.json({
    success: true,
    users: users
  });
}
