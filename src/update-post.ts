import {prisma} from '../lib/prisma.js';

async function main(){
    const user=await prisma.user.update({
        where:{
            id:6
        },
        data:{
            posts:{
                updateMany:{
                    where:{
                        published:false
                    },
                    data:{
                        published:true
                    }
                }
            }
        }
    })
    console.log(user);
}
main()