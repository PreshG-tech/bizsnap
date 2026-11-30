'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

const TestSupabase = () => {
  const [status, setStatus] = useState('Testing connection...')
  const [details, setDetails] = useState<string | null>(null)

  useEffect(() => {
    const testConnection = async () => {
      try {
        const { data, error } = await supabase
          .from('businesses')
          .select('*')
          .limit(1)

        if (error) {
          setStatus('❌ Supabase Error')
          setDetails(JSON.stringify(error, null, 2))
        } else {
          setStatus('✅ Supabase Connected!')
          setDetails(JSON.stringify(data, null, 2))
        }
      } catch (err: any) {
        setStatus('❌ Network / Runtime Error')
        setDetails(err?.message || String(err))
      }
    }

    testConnection()
  }, [])

  return (
    <div style={{ padding: '20px', fontFamily: 'monospace' }}>
      <h1>{status}</h1>
      <pre>{details}</pre>
    </div>
  )
}

export default TestSupabase
