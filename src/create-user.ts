import { prisma } from "../lib/prisma.js";

async function main() {
  const user = await prisma.user.create({
    data: {
      email: "sumit12@gmail.com",
      name: "Sumit Pathak",
    },
  });

  console.log(user);
}

main()
  