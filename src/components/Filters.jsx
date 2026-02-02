export default function Filters({ activeFilter, setActiveFilter }) {
  return (
    <ul className="filters">
      <li>
        <a className={activeFilter === 'all' ? 'selected' : ''} onClick={() => setActiveFilter('all')}>
          All
        </a>
      </li>
      <li>
        <a className={activeFilter === 'active' ? 'selected' : ''} onClick={() => setActiveFilter('active')}>
          Active
        </a>
      </li>
      <li>
        <a className={activeFilter === 'completed' ? 'selected' : ''} onClick={() => setActiveFilter('completed')}>
          Completed
        </a>
      </li>
    </ul>
  )
}
