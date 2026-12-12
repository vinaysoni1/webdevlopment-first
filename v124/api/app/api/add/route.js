export async function POST(request) {
  const data = await request.json();

  console.log(data);

  return Response.json({
    message: "API working successfully",
    data: data
  });
}

// 1. GET – Fetch data from API.
// 2. POST – Send data to API.
// 3. PUT – Update existing data.
// 4. PATCH – Partially update data.
// 5. DELETE – Delete data.