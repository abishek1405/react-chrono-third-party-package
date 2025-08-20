// Write your code here
import {Component} from 'react'
import {AiFillClockCircle} from 'react-icons/ai'

class TimelineView extends Component {
  render() {
    const {data} = this.props
    return (
      <div className="course-main">
        <div className="head-container">
          <h1>{data.courseTitle}</h1>
          <p>
            <AiFillClockCircle /> {data.duration}
          </p>
        </div>
        <p>{data.description}</p>
        <div className="btn-con">
          {data.tagsList.map(each => (
            <p key={each.id} className="course-btn">
              {each.name}
            </p>
          ))}
        </div>
      </div>
    )
  }
}

export default TimelineView
