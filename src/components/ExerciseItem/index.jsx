import {BsCheckCircleFill} from 'react-icons/bs'
import './index.css'

const ExerciseItem = props => {
  const {exerciseDetails, updateExerciseItemAsCompleted} = props
  const {id, name, imageUrl, calories, isCompleted} = exerciseDetails

  const onClickCompleteIcon = () => {
    updateExerciseItemAsCompleted(id)
  }

  return (
    <li className="exercise-item">
      <div className="exercise-details-container">
        <img className="exercise-image" src={imageUrl} alt={name} />
        <div className="exercise-details">
          <p className="exercise-name">{name}</p>
          <p className="exercise-calories">{calories} Cal</p>
        </div>
      </div>
      <div className="exercise-completion-status">
        <button
          className="exercise-button"
          data-testid="complete"
          onClick={onClickCompleteIcon}
        >
          {isCompleted ? (
            <BsCheckCircleFill data-testid="check-icon" color="#fe805d" />
          ) : (
            <BsCheckCircleFill data-testid="check-icon" color="#cbd5e1" />
          )}
        </button>
      </div>
    </li>
  )
}

export default ExerciseItem
