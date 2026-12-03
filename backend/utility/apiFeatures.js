
class apiFeatures{
    constructor(mongooseQuery , queryObject){
        this.mongooseQuery = mongooseQuery;
        this.queryObject = queryObject;
    }

    filter(){
        const queryStringObject = { ...this.queryObject };   // array include all query
        const excludeFields = ['page', 'sort', 'limit', 'fields', 'keyword'];  // array include specific query (pagination query)
        excludeFields.forEach( (field)=>{
            delete queryStringObject[field];
        });
        let queryStr = JSON.stringify(queryStringObject);
        queryStr = queryStr.replace(/\b(gte|gt|lte|lt)\b/g , (match) => `$${match}`);
        // convert string to object
        this.mongooseQuery = this.mongooseQuery.find(JSON.parse(queryStr));

        return this;
    }

    sort(){
        if(this.queryObject.sort){
            const sortBy = this.queryObject.sort.split(',').join(' ');
            this.mongooseQuery = this.mongooseQuery.sort( sortBy );
        }else{
            this.mongooseQuery = this.mongooseQuery.sort( '-createdAt' ); 
        }

        return this;
    }

    limitFields(){
        //get product with specific fields
        if(this.queryObject.fields){
            const field = this.queryObject.fields.split(',').join(' ');
            this.mongooseQuery = this.mongooseQuery.select( field );
        }else{
            this.mongooseQuery = this.mongooseQuery.select( '-__v' );
        }

        return this;
    }

    search( modelName ){
        if(this.queryObject.keyword){
            let query = {};

            if(modelName === "products"){
                query.$or = [
                    { title: { $regex: this.queryObject.keyword , $options: 'i' } },
                    { description: { $regex: this.queryObject.keyword , $options: 'i' } }
                ];
            }else{
                query = { name: { $regex: this.queryObject.keyword , $options: 'i' } }
            }
            

            this.mongooseQuery = this.mongooseQuery.find(query);
        }

        return this;
    }

    pagination( documentsCount ){
        const page = this.queryObject.page * 1 || 1;
        const limit =this.queryObject.limit * 1 || 1000;
        const skipElement = (page - 1) * limit;
        const endIndex = page * limit;

        const paginat = {};
        paginat.currentPage = page;
        paginat.limit = limit;
        paginat.numberOfPages = Math.ceil( documentsCount / limit ); 

        // next page
        if(endIndex < documentsCount){
            paginat.next = page + 1 ;
        }

        // previos page
        if(skipElement > 0){
            paginat.pev = page - 1 ;
        }

        this.mongooseQuery = this.mongooseQuery.skip(skipElement).limit(limit);
        this.paginatResult = paginat;

        return this;
    }

}

module.exports = apiFeatures;