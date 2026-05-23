import {prisma} from '../lib/prisma.js';

async function main(){
    await prisma.user.create({
        data:{
            email:"shubham123@gmail.com",
            name:"Shubham Kumar",
            posts:{
              create:[
                    {
                title:"My first post",
                content:"This is the content of my first post"
            },
        {
            title:"My second post",
            content:"This is the content of my second post"
        }
    ]
    }
        }
    })
}
main()