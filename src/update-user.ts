import {prisma} from '../lib/prisma.js';

async function main(){
    await prisma.user.update({
        where:{
            id:1
        },
        data:{
            name:"Sumit Kumar Pathak"
        }
    })
}
main()