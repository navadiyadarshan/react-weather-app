import { Link } from 'react-router-dom'
import FaqList from '../components/FaqList.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { FAQ } from '../faqData.js'
import usePageTitle from '../hooks/usePageTitle.js'

function Faq() {
  usePageTitle('FAQ')

  return (
    <>
      <PageHeader title="Frequently asked questions">About searching, forecasts and your data.</PageHeader>
      <div className="wrap prose">
        <FaqList items={FAQ} />
        <p>Still have a question? <Link to="/contact">Contact us</Link>.</p>
      </div>
    </>
  )
}

export default Faq
