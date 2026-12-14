
import styles from './GeriatricFields.module.css'
import { Bi } from '../../../i18n/bi'

type LeisureHobbiesProps = {
  values: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  expandedSections: Record<string, boolean>
  toggleSection: (sectionKey: string) => void
}

export default function LeisureHobbies({ values, onFieldChange, expandedSections, toggleSection }: LeisureHobbiesProps) {
  const handleChange = (key: string, raw: string) => {
    let val = raw
    if (key === 'checkbox') {
      // For checkboxes, toggle between 'true' and 'false'
      val = raw === 'true' ? 'false' : 'true'
    } else {
      // Allow all text characters
      val = raw
    }
    onFieldChange(key, val)
  }

  return (
    <div className={styles.fieldSection}>
      <button 
        className={styles.collapsibleHeader}
        onClick={() => toggleSection('leisureHobbies')}
        aria-expanded={expandedSections.leisureHobbies}
      >
        <span><Bi>10. Leisure, Hobbies, and Favorite Places</Bi></span>
        <span className={`${styles.arrow} ${expandedSections.leisureHobbies ? styles.arrowDown : styles.arrowRight}`}>
          ▼
        </span>
      </button>
      <div className={`${styles.collapsibleContent} ${expandedSections.leisureHobbies ? styles.expanded : ''}`}>
        <div className={styles.fieldGrid}>
          
          {/* Favorite leisure activities */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Do you have any favorite leisure activities?</Bi></label>
            <div className={styles.radioGroupGrid}>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="favoriteLeisureActivities"
                  value="Yes"
                  checked={values['favoriteLeisureActivities'] === 'Yes'}
                  onChange={(e) => handleChange('favoriteLeisureActivities', e.target.value)}
                  className={styles.radio}
                />
                <span><Bi>Yes</Bi></span>
              </label>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="favoriteLeisureActivities"
                  value="No"
                  checked={values['favoriteLeisureActivities'] === 'No'}
                  onChange={(e) => handleChange('favoriteLeisureActivities', e.target.value)}
                  className={styles.radio}
                />
                <span><Bi>No</Bi></span>
              </label>
            </div>
          </div>
          
          {/* Leisure activities specify */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>If yes, please specify</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['leisureActivitiesSpecify'] || ''}
              onChange={(e) => handleChange('leisureActivitiesSpecify', e.target.value)}
              placeholder="Specify your favorite leisure activities..."
              lang="auto"
            />
          </div>
          
          {/* Hobbies */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Which hobbies do you practice regularly?</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['hobbies'] || ''}
              onChange={(e) => handleChange('hobbies', e.target.value)}
              placeholder="List your regular hobbies..."
              lang="auto"
            />
          </div>
          
          {/* Favorite places */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Favorite places you enjoy visiting</Bi></label>
            <div className={styles.checkboxGroupGrid}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['favoritePlaces_publicParks'] === 'true'}
                  onChange={(e) => handleChange('favoritePlaces_publicParks', e.target.checked.toString())}
                />
                <span><Bi>Public parks</Bi></span>
              </label>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['favoritePlaces_cafesRestaurants'] === 'true'}
                  onChange={(e) => handleChange('favoritePlaces_cafesRestaurants', e.target.checked.toString())}
                />
                <span><Bi>Cafés / Restaurants</Bi></span>
              </label>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['favoritePlaces_religiousPlaces'] === 'true'}
                  onChange={(e) => handleChange('favoritePlaces_religiousPlaces', e.target.checked.toString())}
                />
                <span><Bi>Religious places</Bi></span>
              </label>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['favoritePlaces_shoppingMalls'] === 'true'}
                  onChange={(e) => handleChange('favoritePlaces_shoppingMalls', e.target.checked.toString())}
                />
                <span><Bi>Shopping malls / Markets</Bi></span>
              </label>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['favoritePlaces_socialClubs'] === 'true'}
                  onChange={(e) => handleChange('favoritePlaces_socialClubs', e.target.checked.toString())}
                />
                <span><Bi>Social clubs</Bi></span>
              </label>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['favoritePlaces_visitingFriends'] === 'true'}
                  onChange={(e) => handleChange('favoritePlaces_visitingFriends', e.target.checked.toString())}
                />
                <span><Bi>Visiting friends or relatives</Bi></span>
              </label>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={values['favoritePlaces_other'] === 'true'}
                  onChange={(e) => handleChange('favoritePlaces_other', e.target.checked.toString())}
                />
                <span><Bi>Other</Bi></span>
              </label>
            </div>
          </div>
          
          {/* Other favorite places */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Other favorite places</Bi></label>
            <input
              className={styles.fieldInput}
              type="text"
              value={values['favoritePlacesOther'] || ''}
              onChange={(e) => handleChange('favoritePlacesOther', e.target.value)}
              placeholder="Specify other favorite places..."
              lang="auto"
            />
          </div>
          
          {/* Leisure frequency */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>How often do you go out for leisure per week?</Bi></label>
            <div className={styles.radioGroupGrid}>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="leisureFrequency"
                  value="Daily"
                  checked={values['leisureFrequency'] === 'Daily'}
                  onChange={(e) => handleChange('leisureFrequency', e.target.value)}
                  className={styles.radio}
                />
                <span><Bi>Daily</Bi></span>
              </label>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="leisureFrequency"
                  value="3-5 times per week"
                  checked={values['leisureFrequency'] === '3-5 times per week'}
                  onChange={(e) => handleChange('leisureFrequency', e.target.value)}
                  className={styles.radio}
                />
                <span><Bi>3-5 times per week</Bi></span>
              </label>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="leisureFrequency"
                  value="1-2 times per week"
                  checked={values['leisureFrequency'] === '1-2 times per week'}
                  onChange={(e) => handleChange('leisureFrequency', e.target.value)}
                  className={styles.radio}
                />
                <span><Bi>1-2 times per week</Bi></span>
              </label>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="leisureFrequency"
                  value="Rarely"
                  checked={values['leisureFrequency'] === 'Rarely'}
                  onChange={(e) => handleChange('leisureFrequency', e.target.value)}
                  className={styles.radio}
                />
                <span><Bi>Rarely</Bi></span>
              </label>
            </div>
          </div>
          
          {/* Satisfied with leisure time */}
          <div className={styles.fieldItem}>
            <label className={styles.fieldLabel}><Bi>Are you satisfied with the amount of time you have for leisure activities?</Bi></label>
            <div className={styles.radioGroupGrid}>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="satisfiedWithLeisureTime"
                  value="Yes"
                  checked={values['satisfiedWithLeisureTime'] === 'Yes'}
                  onChange={(e) => handleChange('satisfiedWithLeisureTime', e.target.value)}
                  className={styles.radio}
                />
                <span><Bi>Yes</Bi></span>
              </label>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="satisfiedWithLeisureTime"
                  value="No"
                  checked={values['satisfiedWithLeisureTime'] === 'No'}
                  onChange={(e) => handleChange('satisfiedWithLeisureTime', e.target.value)}
                  className={styles.radio}
                />
                <span><Bi>No</Bi></span>
              </label>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="satisfiedWithLeisureTime"
                  value="Sometimes"
                  checked={values['satisfiedWithLeisureTime'] === 'Sometimes'}
                  onChange={(e) => handleChange('satisfiedWithLeisureTime', e.target.value)}
                  className={styles.radio}
                />
                <span><Bi>Sometimes</Bi></span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
