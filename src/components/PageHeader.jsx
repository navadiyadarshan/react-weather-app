import Sky from './Sky.jsx'

function PageHeader({ title, children }) {
  return (
    <div className="panel page-header">
      <Sky />
      <div className="wrap">
        <h1>{title}</h1>
        {children && <p>{children}</p>}
      </div>
    </div>
  )
}

export default PageHeader
