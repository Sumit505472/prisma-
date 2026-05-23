import { prisma } from "../lib/prisma.js";


async function main() {
  const post = await prisma.post.create({
    data: {
     title: "title of post",
     content: "second post for id 1",
     author: {
        connect: {
            id: 1
        }
     }
    }
  })

  console.log(post);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
