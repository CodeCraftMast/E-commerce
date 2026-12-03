const asyncHandler = require("express-async-handler");
const ApiError = require("../utility/apiError");
const apiFeatures = require("../utility/apiFeatures");

exports.createOne = ( Model ) => {
    return asyncHandler( async (req , res , next)=>{
        const allContent = req.body;

        const document = await Model.create( allContent );

        document.save();
        res.status(201).json({ data: document });
    });
}


exports.getAll = ( Model , modelName = '' ) => {
    return asyncHandler( async (req , res , next)=>{
        // 1) filter
        let filter = {};
        if(req.filterObj){
            filter = req.filterObj;
        }

        // 2) search keyword
        if (req.query.keyword) {
            if (modelName === "products") {
                filter.$or = [
                    { title: { $regex: req.query.keyword, $options: "i" } },
                    { description: { $regex: req.query.keyword, $options: "i" } }
                ];
            } else {
                filter.name = { $regex: req.query.keyword, $options: "i" };
            }
        }

        // 1) build query
        const countFeature = new apiFeatures(Model.find(filter), req.query)
            .filter()
            .search(modelName);

        const documentsCount = await countFeature.mongooseQuery.countDocuments();

        const apiFeature = new apiFeatures( Model.find(filter) , req.query )
            .filter()
            .sort()
            .limitFields()
            .search(modelName)
            .pagination(documentsCount);
    
        // 2) excute query
        const { mongooseQuery, paginatResult } = apiFeature;
        const document = await mongooseQuery;
    
        res.status(200).json({ 
            totalResults: documentsCount,
            paginationOfResults: document.length, 
            paginatResult, 
            data: document 
        });
    });
}


exports.getOne = ( Model, populationOption ) => {
    return asyncHandler( async (req , res , next)=>{
        const { id } = req.params;

        // 1) Build query
        let query = Model.findById(id);
        if (populationOption) {
          query = query.populate(populationOption);
        }

        // 2) Execute query
        const document = await query;
        
        if( !document ){
            return next( new ApiError(`no document for this id: ${id}` , 404) );
        }
        res.status(200).json({ data: document });
    });
}


exports.updateOne = ( Model ) => {
    return asyncHandler( async (req , res , next)=>{
        const { id } = req.params;
        const allContent = req.body;

        const document = await Model.findByIdAndUpdate( id , allContent , {
            new: true 
        });
        
        if( !document ){
            // create ApiError class send error details to errorMidleware
            return next( 
                new ApiError(`no document for this id: ${id}` , 404)
            );
        }

        // Trigger "save" event when update document
        document.save();
        
        res.status(200).json({ data: document });
    });
}


exports.deleteOne = ( Model ) => {
    return asyncHandler( async (req , res , next)=>{
        const { id } = req.params;

        const document = await Model.findByIdAndDelete( id );
        
        if( !document ){
            // create ApiError class send error details to errorMidleware
            return next( new ApiError(`no document for this id: ${id}` , 404) );
        }

        res.status(204).send();
    });
}
