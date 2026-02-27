import { useDoctorAuthStore } from '../../stores/useDoctorAuthStore'
import { DoctorLoginPage } from './DoctorLoginPage'
import { DoctorShell } from '../../components/layout/DoctorShell'

export function DoctorRoute() {
  const isAuthenticated = useDoctorAuthStore((s) => s.isAuthenticated)

  if (!isAuthenticated) {
    return <DoctorLoginPage />
  }

  return <DoctorShell />
}
