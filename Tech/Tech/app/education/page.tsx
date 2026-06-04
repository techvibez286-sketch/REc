import { redirect } from 'next/navigation';

/** Legacy route — redirects to the Education industry page. */
export default function EducationRedirectPage() {
  redirect('/industries/education');
}
