import  XLSX from 'xlsx'


export class exceldata{

    static getData(filepath:string,sheetName:string,rowNumber:number){

        const Workbook = XLSX.readFile(filepath);
        const worksheet=  Workbook.Sheets[sheetName];

        const data :any = XLSX.utils.sheet_to_json(worksheet);
        
        return data [rowNumber];




    }
}