const request = require('supertest')
const { expect } = require('chai')
require('dotenv').config()
const { obterToken } = require('../helpers/autenticacao')
describe('Transferencias', () => {
    describe('POST /transferencias', () => {
        it('Deve retornar 201 quando o valor da transferência for maior ou igual a R$ 10,00', async () => {
            const token = await obterToken('julio.lima', '123456')

            const response = await request(process.env.BASE_URL)
                .post('/transferencias')
                .set('Content-Type', 'application/json')
                .set('Authorization', `Bearer ${token}`)
                .send({
                    contaOrigem: 1,
                    contaDestino: 2,
                    valor: 11,
                    token: ""
                })

            expect(response.status).to.equal(201)

        })

        it('Deve retornar 422 quando o valor da transferencia for abaixo de R$ 10,00', async () => {
            const token = await obterToken('julio.lima', '123456')

            const response = await request(process.env.BASE_URL)
                .post('/transferencias')
                .set('Content-Type', 'application/json')
                .set('Authorization', `Bearer ${token}`)
                .send({
                    contaOrigem: 1,
                    contaDestino: 2,
                    valor: 7,
                    token: ""
                })

            expect(response.status).to.equal(422)

        })
    })
})