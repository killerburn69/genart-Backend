export interface IUserWeb3 {
    id: number;
  
    walletAddress: string;
  
    email: string;
  
    password: string;
  
    isRegister: boolean;
  
    credits: number;
  
    createdAt: Date;
  
    updatedAt: Date;
  
    deletedAt: Date | null;

    resetPasswordNumber:string

    refreshToken:string

    claimDate:Date


  }
  