import { createClient } from '@/lib/supabase/server';
import { addCertification, updateCertification, deleteCertification } from './actions';
import CertificationRow from './CertificationRow';
import ActionForm from '@/components/admin/ActionForm';

export default async function AdminCertificationsPage() {
  const supabase = await createClient();
  const { data: items } = await supabase.from('certifications').select('*').order('sort_order');

  return (
    <div>
      <h1 className="font-display text-2xl mb-1">Certifications</h1>
      <p className="text-ink-dim text-sm mb-8">Section is hidden on the homepage until you add one.</p>

      <ActionForm action={addCertification} className="glass p-4 flex flex-col gap-3 mb-8">
        <div className="grid grid-cols-2 gap-3">
          <input name="title" required placeholder="Title" />
          <input name="issuer" required placeholder="Issuer" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <input name="issue_date" type="date" />
          <input name="credential_url" placeholder="Credential URL" />
        </div>
        <input name="sort_order" type="number" defaultValue={0} className="!w-20" />
        <button type="submit" className="self-start text-[13px] px-4 py-2.5 rounded-lg border border-white/10 hover:border-accent hover:text-accent transition">
          + Add certification
        </button>
      </ActionForm>

      <div className="flex flex-col gap-3">
        {(items || []).map((i) => (
          <CertificationRow key={i.id} item={i} onUpdate={updateCertification} onDelete={deleteCertification} />
        ))}
        {!items?.length && <p className="text-ink-faint text-sm">No certifications yet.</p>}
      </div>
    </div>
  );
}
