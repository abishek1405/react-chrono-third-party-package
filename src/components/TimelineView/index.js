// Write your code here
import {Component} from 'react'
import {Chrono} from 'react-chrono'
import CourseTimelineCard from '../CourseTimelineCard'
import ProjectTimelineCard from '../ProjectTimelineCard'

class TimelineView extends Component {
  render() {
    const {timelineItemsList} = this.props
    return (
      <div className="main">
        <h1 className="dark-blue">MY JOURNEY OF CCBP 4.0</h1>
        <h1 className="light-blue">CCBP 4.0</h1>
        <Chrono
          mode="VERTICAL_ALTERNATING"
          theme={{
            primary: '#0967d2',
            secondary: 'white',
            cardBgColor: 'white',
            cardForeColor: 'violet',
            titleColor: '#0967d2',
          }}
          items={timelineItemsList}
        >
          {timelineItemsList.map(each => {
            if (each.categoryId === 'COURSE') {
              return <CourseTimelineCard data={each} key={each.id} />
            }
            return <ProjectTimelineCard data={each} key={each.id} />
          })}
        </Chrono>
      </div>
    )
  }
}

export default TimelineView
