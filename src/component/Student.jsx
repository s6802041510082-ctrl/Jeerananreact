import mook from '../image/jeeranan.jpg'
import '../css/tct.css';

function Student(props) {

    return(
        <div style={{backgroundColor: '#CCC'}}>
            <h1>My Profile</h1>
            <div className='img-center'>
            <img src={mook} alt='Jeeranan Thaoun' width={500}/>
            </div>
            <br />
            <hr />
            ID: { props.stdInfo.id  //props.stdid
            }
            <br />
            <div className='comedu'>
            Name: { props.stdInfo.name  //props.name
            }
            </div>
            <br />
            Section: { props.stdInfo.section}
            <p>
                enjoy with your major.
            </p>
           
        </div>
    )
}

export default Student;
