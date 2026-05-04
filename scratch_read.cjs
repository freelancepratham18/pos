const fs = require('fs');
const mammoth = require('mammoth');

const filePath = 'd:\\CAFE POS\\table-tab-master\\🍽 menu with full description (1).docx';

mammoth.extractRawText({path: filePath})
    .then(function(result){
        const text = result.value; 
        console.log("EXTRACTED_TEXT_START");
        console.log(text);
        console.log("EXTRACTED_TEXT_END");
    })
    .catch(function(err){
        console.error(err);
    });
