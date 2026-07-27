import { useParams } from "react-router-dom";
import Variables from "../pages/javascript/variables";
import DataTypes from "../pages/javascript/Datatypes";
import Functions from "../pages/javascript/Functions";

const components = {

    variables: Variables,

    datatypes: DataTypes,
    functions:Functions,

};

function JavaScriptTopic(){

    const { slug } = useParams();

    const TopicComponent = components[slug];
    console.log(slug)
    if(!TopicComponent){

        return <h2>Topic Not Found</h2>;

    }

    return <TopicComponent />;

}

export default JavaScriptTopic;