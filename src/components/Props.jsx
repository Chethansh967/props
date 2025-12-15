const Props=(props)=>{
    
    return(
      <>
      <div style={{backgroundColor:props.color?'orange':'blue'}}>
       <h1 style={{display:'flex'}}>Name:{props.persInfo.name}</h1>
       <h1 style={{display:'flex'}}>LastName:{props.persInfo.lastName}</h1>
       <h1 style={{display:'flex'}}>Age:{props.persInfo.age>'18'?props.persInfo.age:'Not egaibale'}</h1>
       <h1 style={{display:'flex'}}>Address:{props.persInfo.address.location},{props.persInfo.address.city}</h1>
       </div>
      </>
    );

}

export default Props;