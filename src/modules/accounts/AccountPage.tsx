import { useState } from 'react'
import { Card, CardBody, CardFooter, CardHeader } from '../../shared/ui/Card'
import Button from '../../shared/ui/Button'
import Input from '../../shared/ui/Input'
import Label from '../../shared/ui/Label'
import Select from '../../shared/ui/Select'
import { Table, THead, TH, TRow, TD } from '../../shared/ui/Table'
import Badge from '../../shared/ui/Badge'
import Tabs from '../../shared/ui/Tabs'
import customersData from '../../data/customers.json'
import productsData from '../../data/products.json'
import { useAlerts } from '../../shared/alerts/AlertContext'
import { storage } from '../../services/storage'

function AccountPage() {
  const { push } = useAlerts()
  const [form, setForm] = useState({
    custId: '',
    productId: '',
    subProductId: '',
    accountNo: '',
    tenor: '',
    maturity: '',
    glNum: '',
    cifNo: '',
    customerName: '',
    accountName: '',
    branchCode: '',
    openedOn: new Date().toISOString().slice(0, 10),
    status: 'Active',
  })
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Account Management</h1>
        <Badge color="blue">Numbering & Lifecycle</Badge>
      </div>

      <Tabs tabs={[
        { id: 'create', label: 'Create', content: (
          <Card>
            <CardHeader>Create Account</CardHeader>
            <CardBody>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="space-y-1.5">
                  <Label required>CIF No.</Label>
                  <Input required value={form.cifNo} onChange={(e) => setForm({ ...form, cifNo: e.target.value })} />
                </div>
                <div className="space-y-1.5">
                  <Label>Customer Name</Label>
                  <Input value={form.customerName} onChange={(e) => setForm({ ...form, customerName: e.target.value })} />
                </div>
                <div className="space-y-1.5">
                  <Label required>Account Name</Label>
                  <Input required value={form.accountName} onChange={(e) => setForm({ ...form, accountName: e.target.value })} />
                </div>
                <div className="space-y-1.5">
                  <Label required>Branch Code</Label>
                  <Input required value={form.branchCode} onChange={(e) => setForm({ ...form, branchCode: e.target.value })} />
                </div>
                <div className="space-y-1.5">
                  <Label required>Cust_Id</Label>
                  <Select value={form.custId} onChange={(e) => setForm({ ...form, custId: e.target.value })}>
                    <option value="">Select...</option>
                    {customersData.customers.map((c) => (<option key={c.id} value={c.id}>{c.id}</option>))}
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>Account_No</Label>
                  <Input placeholder="Auto-generated" disabled value={form.accountNo} />
                </div>
                <div className="space-y-1.5">
                  <Label>Opened On (Auto)</Label>
                  <Input disabled value={form.openedOn} />
                </div>
                <div className="space-y-1.5">
                  <Label>Status</Label>
                  <Select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                    <option>Active</option>
                    <option>Inactive</option>
                    <option>Deactivated</option>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label required>Product</Label>
                  <Select value={form.productId} onChange={(e) => setForm({ ...form, productId: e.target.value })}>
                    <option value="">Select...</option>
                    {productsData.products.map((p) => (<option key={p.id} value={p.id}>{p.name}</option>))}
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label required>Sub-Product</Label>
                  <Select value={form.subProductId} onChange={(e) => setForm({ ...form, subProductId: e.target.value })}>
                    <option value="">Select...</option>
                    {productsData.subProducts.filter(sp => !form.productId || sp.productId === form.productId).map((sp) => (<option key={sp.id} value={sp.id}>{sp.name}</option>))}
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>Tenor (days)</Label>
                  <Input value={form.tenor} onChange={(e) => setForm({ ...form, tenor: e.target.value })} />
                </div>
                <div className="space-y-1.5">
                  <Label>Maturity</Label>
                  <Input value={form.maturity} onChange={(e) => setForm({ ...form, maturity: e.target.value })} />
                </div>
                <div className="space-y-1.5">
                  <Label>GL_Num</Label>
                  <Input value={form.glNum} onChange={(e) => setForm({ ...form, glNum: e.target.value })} />
                </div>
              </div>
              <div className="text-xs text-gray-500 mt-2">Cust_Name, GL_Num, Tenor, Maturity auto-fetched placeholders.</div>
            </CardBody>
            <CardFooter>
              <div className="flex gap-2">
                <Button onClick={() => {
                  if (!form.custId || !form.subProductId) return
                  setForm({ ...form, accountNo: '001-' + Math.floor(Math.random()*1000000).toString().padStart(6, '0') })
                }}>Generate Account No</Button>
                <Button onClick={() => {
                  if (!form.cifNo || !form.accountName || !form.branchCode) return
                  const id = 'ACC-' + Math.random().toString(36).slice(2,8).toUpperCase()
                  storage.addItem('accounts', { id, ...form })
                  push('success', `Record created with ID: ${id}`)
                }}>Create</Button>
                <Button variant="secondary">Reset</Button>
              </div>
            </CardFooter>
          </Card>
        ) },
        { id: 'modify', label: 'Modify', content: (
          <Card>
            <CardHeader>Modify Account</CardHeader>
            <CardBody>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1.5"><Label>Account_No</Label><div className="flex gap-2"><Input placeholder="Lookup..." /><Button variant="secondary">Lookup</Button></div></div>
                <div className="space-y-1.5"><Label>Tenor</Label><Input /></div>
                <div className="space-y-1.5"><Label>Maturity</Label><Input /></div>
              </div>
            </CardBody>
            <CardFooter>
              <Button onClick={() => push('success', 'Record modified successfully')}>Save</Button>
            </CardFooter>
          </Card>
        ) },
        { id: 'verify', label: 'Verify', content: (<Card><CardBody>Verification disabled for Phase 1.</CardBody></Card>), disabled: true },
        { id: 'view', label: 'View', content: (
          <Card>
            <CardHeader>Accounts</CardHeader>
            <CardBody>
              <div className="overflow-x-auto">
                <Table>
                  <THead>
                    <TRow>
                      <TH>Account No</TH>
                      <TH>Customer</TH>
                      <TH>Product</TH>
                      <TH>Balance</TH>
                    </TRow>
                  </THead>
                  <tbody>
                    {[...storage.getList<any>('accounts')].map((a) => (
                      <TRow key={a.id}>
                        <TD>{a.accountNo || '—'}</TD>
                        <TD>{a.customerName || a.custId}</TD>
                        <TD>{productsData.products.find(p => p.id === a.productId)?.name || '—'}</TD>
                        <TD>—</TD>
                      </TRow>
                    ))}
                  </tbody>
                </Table>
              </div>
            </CardBody>
          </Card>
        ) },
      ]} />

    </div>
  )
}

export default AccountPage


