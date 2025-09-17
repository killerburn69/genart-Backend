import { UserWeb3Entity } from "src/userWeb3/entities";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";


@Entity({name:"user_inventory"})
export class UserInventoryEntity{
    @PrimaryGeneratedColumn()
    id:number

    @Column({type:'varchar',default:""})
    imgOneUrl:string

    @Column({type:"varchar", default:""})
    imgTwoUrl:string

    @Column({type:'varchar', default:""})
    style:string

    @Column({type:"varchar", default:""})
    combineModes:string

    @Column({type:"varchar", default:""})
    imgFinalUrl:string

    @Column({type:"varchar", default:""})
    description:string

    @ManyToOne(()=>UserWeb3Entity, user=>user.userInventory,{
        nullable:false,
        onDelete:"CASCADE", // khi user bị xóa, xóa các hàng liên quan
        eager:false
    })
    @JoinColumn({name:"userId"})
    user:UserWeb3Entity
}