import { Card, CardBody } from '../../shared/ui/Card'

function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card><CardBody>
          <div className="text-sm text-gray-500">Customers</div>
          <div className="text-2xl font-semibold">1</div>
        </CardBody></Card>
        <Card><CardBody>
          <div className="text-sm text-gray-500">Accounts</div>
          <div className="text-2xl font-semibold">1</div>
        </CardBody></Card>
        <Card><CardBody>
          <div className="text-sm text-gray-500">Products</div>
          <div className="text-2xl font-semibold">1</div>
        </CardBody></Card>
      </div>
    </div>
  )
}

export default DashboardPage


