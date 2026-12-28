import { Dialog } from 'radix-ui'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { owners, stages, type Lead } from './data'
export function LeadDrawer({
  lead,
  close,
  save,
}: {
  lead: Lead
  close: () => void
  save: (item: Lead) => void
}) {
  return (
    <Dialog.Root
      open
      onOpenChange={(open) => {
        if (!open) close()
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="veil" />
        <Dialog.Content className="sheet">
          <div className="line">
            <Dialog.Title>{lead.id ? 'Lead details' : 'Add lead'}</Dialog.Title>
            <Dialog.Close aria-label="Close" className="icon">
              <X />
            </Dialog.Close>
          </div>
          <Dialog.Description>
            Demo workspace · Use sample details only. Changes stay in this tab.
          </Dialog.Description>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              const d = new FormData(e.currentTarget)
              const value = (k: string) => String(d.get(k) ?? '').trim()
              save({
                ...lead,
                name: value('name'),
                area: value('area'),
                property: value('property'),
                source: value('source'),
                budget: value('budget'),
                note: value('note'),
                stage: value('stage') as Lead['stage'],
                owner: value('owner'),
                day: value('day'),
                time: value('day') ? value('time') : '',
              })
            }}
          >
            <label className="wide">
              Full name
              <input
                name="name"
                required
                pattern=".*\S.*"
                maxLength={60}
                defaultValue={lead.name}
              />
            </label>
            <label>
              Requirement
              <input
                name="property"
                placeholder="3 BHK Apartment"
                defaultValue={lead.property}
              />
            </label>
            <label>
              Locality
              <input
                name="area"
                placeholder="Arera Colony"
                defaultValue={lead.area}
              />
            </label>
            <label>
              Budget
              <input
                name="budget"
                placeholder="₹85 L"
                defaultValue={lead.budget}
              />
            </label>
            <label>
              Lead source
              <input name="source" defaultValue={lead.source} />
            </label>
            <label>
              Stage
              <select name="stage" defaultValue={lead.stage}>
                {stages.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <label>
              Assigned to
              <select name="owner" defaultValue={lead.owner}>
                {owners.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <label>
              Next follow-up
              <input type="date" name="day" defaultValue={lead.day} />
            </label>
            <label>
              Time
              <input
                type="time"
                name="time"
                defaultValue={lead.day ? lead.time : ''}
              />
            </label>
            <label className="wide">
              Notes
              <textarea name="note" rows={3} defaultValue={lead.note} />
            </label>
            <div className="wide line">
              <Dialog.Close asChild>
                <Button type="button" variant="outline">
                  Cancel
                </Button>
              </Dialog.Close>
              <Button type="submit">
                {lead.id ? 'Save changes' : 'Save lead'}
              </Button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
