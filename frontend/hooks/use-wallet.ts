"use client"

import { useState, useCallback } from "react"

interface WalletState {
  address: string | null
  balance: string
  isConnected: boolean
  chainId: number | null
}

export function useWallet() {
  const [state, setState] = useState<WalletState>({
    address: null,
    balance: "0.00",
    isConnected: false,
    chainId: null,
  })

  const connect = useCallback(async () => {
    // Simulated wallet connection for demo
    // In production, integrate with ethers.js and MetaMask
    try {
      // Simulate connection delay
      await new Promise((resolve) => setTimeout(resolve, 500))
      
      // Demo wallet state
      setState({
        address: "0x742d35Cc6634C0532925a3b844Bc9e7595f3Bd21",
        balance: "2.45",
        isConnected: true,
        chainId: 1,
      })
    } catch (error) {
      console.error("Failed to connect wallet:", error)
    }
  }, [])

  const disconnect = useCallback(() => {
    setState({
      address: null,
      balance: "0.00",
      isConnected: false,
      chainId: null,
    })
  }, [])

  const switchNetwork = useCallback(async (chainId: number) => {
    setState((prev) => ({ ...prev, chainId }))
  }, [])

  return {
    ...state,
    connect,
    disconnect,
    switchNetwork,
  }
}
