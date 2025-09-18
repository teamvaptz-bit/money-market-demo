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
import { useAlerts } from '../../shared/alerts/AlertContext'
import { storage } from '../../services/storage'

function CustomerPage() {
  const { push } = useAlerts()
  const [form, setForm] = useState({ custType: '', firstName: '', lastName: '', tradeName: '', mobile: '', externalCif: '', address: '' })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Customer Management</h1>
        <Badge color="blue">Create & Modify</Badge>
      </div>

      <Tabs tabs={[
        { id: 'create', label: 'Create', content: (
          <Card>
            <CardHeader>Create Customer</CardHeader>
            <CardBody>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <Label required>Cust_Type</Label>
                  <Select value={form.custType} onChange={(e) => setForm({ ...form, custType: e.target.value })}>
                    <option value="">Select...</option>
                    <option>Individual</option>
                    <option>Corporate</option>
                    <option>Bank</option>
                  </Select>
                </div>
                <div className="space-y-1.5 md:col-span-1">
                  <Label>External CIF</Label>
                  <Input value={form.externalCif} onChange={(e) => setForm({ ...form, externalCif: e.target.value })} placeholder="External CIF No." />
                  <div>
                    <Button variant="secondary" size="sm" className="mt-2" onClick={() => push('info', 'Fetched data for External CIF (placeholder)')}>Fetch</Button>
                  </div>
                </div>
                {form.custType === 'Individual' && (
                  <>
                    <div className="space-y-1.5">
                      <Label required>First name</Label>
                      <Input required value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} />
                      {!form.firstName && <div className="text-xs text-red-600">First name is required</div>}
                    </div>
                    <div className="space-y-1.5">
                      <Label required>Last name</Label>
                      <Input required value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} />
                      {!form.lastName && <div className="text-xs text-red-600">Last name is required</div>}
                    </div>
                  </>
                )}
                {(form.custType === 'Corporate' || form.custType === 'Bank') && (
                  <div className="space-y-1.5">
                    <Label required>Trade_Name</Label>
                    <Input required value={form.tradeName} onChange={(e) => setForm({ ...form, tradeName: e.target.value })} />
                    {!form.tradeName && <div className="text-xs text-red-600">Trade_Name is required</div>}
                  </div>
                )}
                <div className="space-y-1.5">
                  <Label>Mobile</Label>
                  <Input value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} placeholder="<= 15 digits" />
                  {form.mobile && !/^\d{1,15}$/.test(form.mobile) && <div className="text-xs text-red-600">Must be numeric up to 15 digits</div>}
                </div>
                <div className="space-y-1.5 md:col-span-3">
                  <Label>Address</Label>
                  <Input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="Street, City, State, ZIP" />
                </div>
              </div>
            </CardBody>
            <CardFooter>
              <div className="flex gap-2">
                <Button onClick={() => {
                  const id = 'CIF-' + Math.random().toString(36).slice(2,8).toUpperCase()
                  const record = { id, ...form }
                  storage.addItem('customers', record)
                  push('success', `Record created with ID: ${id}`)
                }}>Save</Button>
                <Button variant="secondary">Reset</Button>
              </div>
            </CardFooter>
          </Card>
        ) },
        { id: 'modify', label: 'Modify', content: (
          <Card>
            <CardHeader>Modify Customer</CardHeader>
            <CardBody>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1.5"><Label>Cust_Id</Label><div className="flex gap-2"><Input placeholder="Lookup..." /><Button variant="secondary">Lookup</Button></div></div>
                <div className="space-y-1.5">
                  <Label required>Cust_Type</Label>
                  <Select defaultValue="">
                    <option value="">Select...</option>
                    <option>Individual</option>
                    <option>Corporate</option>
                    <option>Bank</option>
                  </Select>
                </div>
                <div className="space-y-1.5 md:col-span-1">
                  <Label>External CIF</Label>
                  <Input placeholder="External CIF No." />
                  <div>
                    <Button variant="secondary" size="sm" className="mt-2">Fetch</Button>
                  </div>
                </div>
                <div className="space-y-1.5"><Label>First name</Label><Input /></div>
                <div className="space-y-1.5"><Label>Last name</Label><Input /></div>
                <div className="space-y-1.5"><Label>Trade_Name</Label><Input /></div>
                <div className="space-y-1.5"><Label>Mobile</Label><Input placeholder="<= 15 digits" /></div>
                <div className="space-y-1.5 md:col-span-3"><Label>Address</Label><Input placeholder="Street, City, State, ZIP" /></div>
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
            <CardHeader>Customer List</CardHeader>
            <CardBody>
              <div className="overflow-x-auto">
                <Table>
                  <THead>
                    <TRow>
                      <TH>Cust_Id</TH>
                      <TH>Type</TH>
                      <TH>Name</TH>
                      <TH>Mobile</TH>
                    </TRow>
                  </THead>
                  <tbody>
                    {[...customersData.customers, ...storage.getList<any>('customers')].map((c) => (
                      <TRow key={c.id}>
                        <TD>{c.id}</TD>
                        <TD>{c.custType}</TD>
                        <TD>{c.firstName ? `${c.firstName} ${c.lastName}` : c.tradeName}</TD>
                        <TD>{c.mobile}</TD>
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

export default CustomerPage


