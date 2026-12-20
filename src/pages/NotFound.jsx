import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import usePageTitle from '../hooks/usePageTitle.js'

function NotFound() {
  usePageTitle('Page not found')

  return (
    <>
      <PageHeader title="Page not found">The address may be mistyped, or the page may have moved.</PageHeader>
      <div className="wrap message"><Link className="button" to="/">Go to the home page</Link></div>
    </>
  )
}

export default NotFound
