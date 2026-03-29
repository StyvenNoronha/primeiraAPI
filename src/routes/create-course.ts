import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { db } from "../database/client.ts";
import { courses } from "../database/schema.ts";
import z from "zod";

export const postCourseRoute: FastifyPluginAsyncZod = async (server) =>{

    server.post('/cursos',{schema:{
        tags:['Curso'],
        body: z.object({
        title: z.string().min(5, 'precisa ter 5 letras no mínimo')
    }),
    response:{
        201: z.object({coursesId: z.uuid()})
    }
    }}, async (request, reply) =>{
    

    const body = request.body
    const coursesTitle = request.body.title


    const result = await db.insert(courses).values({title: coursesTitle}).returning()

    return reply.status(201).send({coursesId: result[0].id})

    })


}