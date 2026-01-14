import config from '../db/config.js'
const { Sequelize, db } = config

const Product = db.define('Product', {
    title:{
        type:Sequelize.STRING,
        unique: true
    },
    content:{
        type:Sequelize.STRING
    },
    image:{
        type:Sequelize.STRING
    },
    count:{
        type: Sequelize.INTEGER,
        defaultValue: 0
    },
    
}, {})

Product.sync()

export default Product