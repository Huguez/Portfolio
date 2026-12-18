import { Tag } from "@/interfaces"
import { cn } from "@/lib";

interface BadgeProps {
   tag: Tag;
}

export const Badge = ({ tag }: BadgeProps) => {

   let style = { className: "" }

   switch (tag) {
      case 'MOVIL':
         style = {
            className: "bg-green-100 border-green-700 text-green-700",
         }
         break;
      case 'BACKEND':
         style = {
            className: "bg-purple-100 border-purple-700 text-purple-700",
         }
         break;
      case 'FRONTEND':
         style = {
            className: "bg-orange-100 border-orange-700 text-orange-700",
         }
         break;
      case 'FULLSTACK':
         style = {
            className: "bg-slate-100 border-slate-700 text-slate-700",
         }
         break;
      default:
         throw new Error("invalid Tag!!!")
   }


   return (
      <span className={
         cn(
            "capitalize text-center text-xs font-medium cursor-pointer rounded-xl border border-solid px-1.5 py-1",
            "inline-flex w-fit whitespace-nowrap",
            style.className,
         )
      }>
         {tag.toLocaleLowerCase()}
      </span>
   )
}
