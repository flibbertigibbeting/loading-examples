'use client'

import { useState } from 'react'
import { Spinner, LoadingMessage, useLoadingMessage } from '@flibbertigibbeting/loading-message'

export default function Home() {
  return (
    <main>
      <h1>@flibbertigibbeting/loading-message Examples</h1>
      
      <section style={{ marginTop: '2rem' }}>
        <h2>1. Basic Spinners</h2>
        <SpinnerExamples />
      </section>

      <section style={{ marginTop: '2rem' }}>
        <h2>2. Loading Messages</h2>
        <LoadingMessageExample />
      </section>

      <section style={{ marginTop: '2rem' }}>
        <h2>3. Button Loading State</h2>
        <ButtonExample />
      </section>

      <section style={{ marginTop: '2rem' }}>
        <h2>4. Custom Hook</h2>
        <HookExample />
      </section>

      <section style={{ marginTop: '2rem' }}>
        <h2>5. Simulated API Call</h2>
        <ApiExample />
      </section>
    </main>
  )
}

// Example 1: Basic Spinners
function SpinnerExamples() {
  const spinnerTypes = ['circle', 'dots-bounce', 'bars', 'orbit', 'pacman'] as const
  
  return (
    <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
      {spinnerTypes.map((type) => (
        <div key={type} style={{ textAlign: 'center' }}>
          <Spinner type={type} size={40} color="#3b82f6" />
          <p style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>{type}</p>
        </div>
      ))}
    </div>
  )
}

// Example 2: Loading Messages
function LoadingMessageExample() {
  return (
    <div style={{ padding: '1rem', background: '#f3f4f6', borderRadius: '8px' }}>
      <LoadingMessage
        messages={[
          "Loading your data...",
          "Fetching from server...",
          "Almost there...",
          "Just a moment...",
        ]}
        interval={2000}
        spinnerType="dots-bounce"
        spinnerColor="#10b981"
      />
    </div>
  )
}

// Example 3: Button with Loading State
function ButtonExample() {
  const [isLoading, setIsLoading] = useState(false)

  const handleClick = () => {
    setIsLoading(true)
    setTimeout(() => setIsLoading(false), 2000)
  }

  return (
    <button
      onClick={handleClick}
      disabled={isLoading}
      style={{
        padding: '0.75rem 1.5rem',
        fontSize: '1rem',
        background: isLoading ? '#9ca3af' : '#3b82f6',
        color: 'white',
        border: 'none',
        borderRadius: '6px',
        cursor: isLoading ? 'not-allowed' : 'pointer',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.5rem',
      }}
    >
      {isLoading ? (
        <>
          <Spinner type="circle" size={16} color="white" />
          Saving...
        </>
      ) : (
        'Save Changes'
      )}
    </button>
  )
}

// Example 4: Custom Hook
function HookExample() {
  const { message, index, isComplete, reset } = useLoadingMessage({
    messages: [
      "Step 1: Validating input...",
      "Step 2: Processing data...",
      "Step 3: Saving to database...",
      "Complete!"
    ],
    interval: 1500,
    loop: false,
  })

  return (
    <div style={{ padding: '1rem', background: '#f3f4f6', borderRadius: '8px' }}>
      <p style={{ marginBottom: '0.5rem' }}>{message}</p>
      <div style={{ 
        height: '8px', 
        background: '#e5e7eb', 
        borderRadius: '4px',
        overflow: 'hidden',
        marginBottom: '1rem'
      }}>
        <div style={{ 
          height: '100%', 
          width: `${((index + 1) / 4) * 100}%`,
          background: '#10b981',
          transition: 'width 0.3s'
        }} />
      </div>
      {isComplete && (
        <button onClick={reset} style={{ 
          padding: '0.5rem 1rem',
          background: '#3b82f6',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}>
          Run Again
        </button>
      )}
    </div>
  )
}

// Example 5: Simulated API Call
function ApiExample() {
  const [data, setData] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchData = async () => {
    setIsLoading(true)
    setError(null)
    setData(null)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 3000))
    
    // Randomly succeed or fail
    if (Math.random() > 0.3) {
      setData('Successfully fetched data! 🎉')
    } else {
      setError('Something went wrong. Please try again.')
    }
    setIsLoading(false)
  }

  return (
    <div style={{ padding: '1rem', background: '#f3f4f6', borderRadius: '8px' }}>
      {!isLoading && !data && !error && (
        <button onClick={fetchData} style={{
          padding: '0.75rem 1.5rem',
          background: '#3b82f6',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer'
        }}>
          Fetch Data
        </button>
      )}

      {isLoading && (
        <LoadingMessage
          messages={[
            "Connecting to server...",
            "Fetching data...",
            "Processing response...",
          ]}
          interval={1000}
          spinnerType="orbit"
        />
      )}

      {data && (
        <div>
          <p style={{ color: '#10b981', marginBottom: '1rem' }}>{data}</p>
          <button onClick={fetchData} style={{
            padding: '0.5rem 1rem',
            background: '#6b7280',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}>
            Fetch Again
          </button>
        </div>
      )}

      {error && (
        <div>
          <p style={{ color: '#ef4444', marginBottom: '1rem' }}>{error}</p>
          <button onClick={fetchData} style={{
            padding: '0.5rem 1rem',
            background: '#ef4444',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}>
            Retry
          </button>
        </div>
      )}
    </div>
  )
}
