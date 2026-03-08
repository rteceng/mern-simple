import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Search(){

    const [keyword, setKeyword] = useState("");
    const navigate = useNavigate();

    const searchHandler = () => {
        if(keyword.trim()){
            navigate('/search?keyword=' + keyword)
        }else{
            navigate('/')
        }
    }

    return <>
    
    <div className="col-12 col-md-6 mt-2 mt-md-0">
        <div className="input-group">
          <input
            type="text"
            id="search_field"
            onChange={(e)=> setKeyword(e.target.value)}
            onBlur={searchHandler}
            className="form-control"
            placeholder="Enter Product Name ..."
          />
          <div className="input-group-append">
            <button id="search_btn" className="btn" onClick={searchHandler}>
              <i className="fa fa-search"></i>
            </button>
          </div>
        </div>
    </div>
    
    </>

};

export default Search;