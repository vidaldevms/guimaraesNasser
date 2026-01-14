import { where } from "sequelize"
import Product from "../models/product.js"

async function productRouter(fastify, _opts) {
    fastify.get('/:id', async(request, reply) => {
        
        try {
            const { id } = request.params
            const product = await Product.findByPk(id)

            if (!product) {
                return reply.code(404).send({ message: 'Product not found' })
            }

            reply.send(product)

        } catch (e) {
            console.error('Error ocurred: ', e.message)
            reply.send(e)
        }
    })

    fastify.put('/:id', async(request, reply) => {
        const { id } = request.params
        const { title, content, image } = request.body

        try {
            const [rowsUpdated] = await Product.update(
                { title, content, image },
                {
                    where: { id }
                }
            )

            if (rowsUpdated === 0) {
                return reply.code(404).send({ message: 'Produto não encontrado' })
            }

            const product = await Product.findByPk(id)
            reply.send(product)
        } catch (e) {
            console.error('Error occurred:', e.message)
            reply.code(500).send(e)
        }

    })

    fastify.delete('/:id', async (request, reply) => {
        const { id } = request.params

        try {
            const rowsDeleted = await Product.destroy({
            where: { id }
            })

            if (rowsDeleted === 0) {
            return reply.code(404).send({ message: 'Produto não encontrado' })
            }

            reply.code(204).send() // padrão REST para DELETE
        } catch (e) {
            console.error('Error occurred:', e.message)
            reply.code(500).send(e)
        }
    })

    fastify.post('/', async (request, reply) => {
        const { title, content, image } = request.body
        
        try {
            const product = await Product.create({title, content, image})
            reply.send(product)
        } catch (e) {
            console.error('Error Ocurred: ', e.message)
            reply.send(e)
        }
    })
}
export default productRouter