import {prisma } from '../lib/prisma.js';

async function main(){
   const user= await prisma.user.findUnique({
        where:{
            id:1
        },
        include:{
            posts:true
        }
    })
    console.log(user);

}
main()