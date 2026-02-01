import ComplateApp from '../../components/ComplateApp/Complate.jsx'
import SmallProjects from '../../components/SmallProject/SmallProject.jsx'
import './Works.css'



function Works() {
    return (
        <div className="container">
            <div className="Work">
                <ComplateApp />
                <SmallProjects />
            </div>
        </div>

    )
}

export default Works