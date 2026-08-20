const cds = require('@sap/cds');

module.exports = cds.service.impl(async function(){
    this.on('Printhelloworld', req => {
        const{input} = req.data
        return'hello,${input}!'
      //  console.log(req.data,input)
     //   return '${req.data.input} world';
    })
})