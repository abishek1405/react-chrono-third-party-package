// Write your code here
import {Component} from 'react'
import {AiFillCalendar} from 'react-icons/ai'

class TimelineView extends Component {
  render() {
    const {data} = this.props
    return (
      <div className="course-main">
        <img src={data.imageUrl} className="project-img" alt="project" />
        <div className="head-container">
          <h1>{data.projectTitle}</h1>
          <p>
            <AiFillCalendar /> {data.duration}
          </p>
        </div>
        <p>{data.description}</p>
        <a href={data.projectUrl} target="_blank" rel="noopener noreferrer">
          Visit
        </a>
      </div>
    )
  }
}

export default TimelineView
