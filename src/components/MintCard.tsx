import React, { useEffect, useState } from 'react'
import { ethers } from 'ethers'
import seaDropAbi from '../contract/iSeaDropAbi.json'

const SEADROP = import.meta.env.VITE_SEADROP_ADDRESS as string
const NFT = import.meta.env.VITE_NFT_CONTRACT_ADDRESS as string
const RPC = import.meta.env.VITE_RPC || 'https://mainnet.base.org'

export default function MintCard(){
  const [connected, setConnected] = useState(false)
  const [addr, setAddr] = useState<string | null>(null)
  const [qty, setQty] = useState<number>(1)
  const [pricePer, setPricePer] = useState<bigint | null>(null)
  const [status, setStatus] = useState<string>('')
  const [loading, setLoading] = useState(false)

  useEffect(()=>{
    if ((window as any).ethereum) {
      (window as any).ethereum.on && (window as any).ethereum.on('accountsChanged', (accs:string[])=>{
        setAddr(accs[0] || null)
        setConnected(accs.length>0)
      })
    }
    fetchPrice()
  }, [])

  async function fetchPrice(){
    try{
      setStatus('Memuat harga...')
      const provider = new ethers.JsonRpcProvider(RPC)
      const seaDrop = new ethers.Contract(SEADROP, seaDropAbi, provider)
      const pd = await seaDrop.getPublicDrop(NFT)
      const p = BigInt(pd.mintPrice.toString())
      setPricePer(p)
      setStatus('')
    }catch(e:any){ console.error(e); setStatus('⚠️ gagal ambil harga public drop') }
  }

  async function connect(){
    try{
      if(!(window as any).ethereum) throw new Error('MetaMask not found')
      const provider = new ethers.BrowserProvider(window.ethereum)
      await provider.send('eth_requestAccounts', [])
      const signer = await provider.getSigner()
      const a = await signer.getAddress()
      setAddr(a)
      setConnected(true)
    }catch(e:any){ setStatus('❌ connect error: '+(e.message||e)) }
  }

  function formatEth(wei: bigint | number | string){
    try{ return ethers.formatUnits(wei.toString(), 18) }catch{ return String(wei) }
  }

  async function mintPublic(){
    try{
      setLoading(true)
      setStatus('Menyiapkan transaksi...')
      if(!(window as any).ethereum) throw new Error('Wallet not found')
      const provider = new ethers.BrowserProvider(window.ethereum)
      await provider.send('eth_requestAccounts', [])
      const signer = await provider.getSigner()
      const seaDrop = new ethers.Contract(SEADROP, seaDropAbi, signer)
      const pd = await seaDrop.getPublicDrop(NFT)
      const price = BigInt(pd.mintPrice.toString())
      const total = price * BigInt(qty)
      setStatus('Mengirim transaksi — total wei: '+String(total))
      const tx = await seaDrop.mintPublic(NFT, ethers.ZeroAddress, ethers.ZeroAddress, qty, { value: total })
      setStatus('🚀 Tx sent: '+tx.hash)
      await tx.wait()
      setStatus('✅ Mint sukses! Tx: '+tx.hash)
    }catch(e:any){ console.error(e); setStatus('❌ Error: '+(e.message||String(e))) }
    finally{ setLoading(false) }
  }

  return (
    <div className="space-y-6 text-center">
      <h2 className="text-3xl font-extrabold">Farcaster Punks</h2>
      <div className="text-sm text-slate-300">Public mint — Base network</div>

      <div className="bg-white/6 rounded-xl p-6 space-y-4 border border-white/6 backdrop-blur-md">
        <div className="flex justify-between items-center">
          <div className="text-left">
            <div className="text-slate-300 text-xs">Price</div>
            <div className="text-xl font-semibold">{pricePer ? `${formatEth(pricePer)} ETH` : '—'}</div>
          </div>
          <div className="text-right">
            <div className="text-slate-300 text-xs">Quantity</div>
            <input
              type="number"
              min={1}
              max={100}
              value={qty}
              onChange={(e)=>setQty(Math.max(1, Number(e.target.value)))}
              className="w-20 text-center bg-black/30 border border-white/10 rounded-lg text-white p-2"
            />
          </div>
        </div>

        <div className="flex gap-3 justify-center">
          <button
            onClick={mintPublic}
            disabled={loading}
            className="px-6 py-3 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-black font-bold shadow-lg"
          >
            {loading ? 'Minting...' : 'Mint Now'}
          </button>

          <a
            href="https://opensea.io/collection/farcaster-punks-59466883/overview"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold shadow-lg"
          >
            Mint on OpenSea
          </a>
        </div>
      </div>

      <div className="text-sm text-slate-300">{status}</div>

      <div className="pt-2 text-xs text-slate-500">
        {connected ? <>Connected: {addr?.slice(0,6)}...{addr?.slice(-4)}</> :
          <button onClick={connect} className="underline hover:text-indigo-300">Connect Wallet</button>}
      </div>
    </div>
  )
}
