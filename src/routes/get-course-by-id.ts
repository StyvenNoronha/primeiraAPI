import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { db } from "../database/client.ts";
import { courses } from "../database/schema.ts";
import z from "zod";
import { eq } from 'drizzle-orm'

export const getCourseRoute: FastifyPluginAsyncZod = async (server) =>{

    server.get('/curso/:id',{schema:{
      tags:['Curso'],
      params: z.object({
        id: z.uuid()
      })
    }},async(request, reply) => {
    
    
      const params = request.params.id
    
      const result = await db.select().from(courses).where(eq(courses.id, params))
    
      if (result.length > 0){
        return { course : result[0]}
      }
    
      return reply.status(404).send()
    })


}