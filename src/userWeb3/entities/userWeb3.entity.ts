import { TransactionLogsEntity } from "src/transactionLogs/entities/transactionLogs.entity";
import { UserInventoryEntity } from "src/userInventory/entities";
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, ManyToOne, OneToMany } from "typeorm";


@Entity({ name: "user_web3" })
export class UserWeb3Entity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({type:"varchar", default:""})
  walletAddress:string

  @Column({unique:true, type:"varchar"})
  email:string;

  @Column({type:"varchar"})
  password:string;

  @Column({type:"boolean", default:false})
  isRegister:boolean

  @Column({default:0,type:"int"})
  credits:number

  @OneToMany(()=>UserInventoryEntity,inv=>inv.user)
  userInventory: UserInventoryEntity[]

  @OneToMany(()=>TransactionLogsEntity,trans=>trans.user)
  userTransactionLogs:TransactionLogsEntity[]

  @Column({default: new Date(), type:"date"})
  claimDate:Date

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;

  @Column({default:"",type:"varchar"})
  resetPasswordNumber:string
  
  @Column({default:"", type:"varchar"})
  refreshToken:string
}
