export type Expense={id:string;household_id:string;name:string;amount_cents:number;expense_date:string;category:string;paid_by:string;split_method:"equal"|"custom"|"individual";notes:string|null;created_by:string;created_at:string};
export type Split={expense_id:string;member_id:string;percentage:number;amount_cents:number};
export type HouseholdMember={id:string;household_id:string;user_id:string;role:"owner"|"member";display_name:string;users?:{email:string}};
export type Settlement={id:string;household_id:string;from_member_id:string;to_member_id:string;amount_cents:number;settled_at:string;notes:string|null};
