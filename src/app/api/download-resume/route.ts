import { env } from "@/config";

const baseUrl = env.NEXT_PUBLIC_BASEURL;

export async function GET() {
   const response = await fetch( `${baseUrl}/user/getResume`);

   if (!response.ok) {
      return new Response("Error downloading PDF", {
         status: response.status,
      });
   }

   return new Response(response.body, {
      headers: {
         "Content-Type": "application/pdf",
         "Content-Disposition":
            'attachment; filename="Carlos_Huguez_Resume.pdf"',
      },
   });
}