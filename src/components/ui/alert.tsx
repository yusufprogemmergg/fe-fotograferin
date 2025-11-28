"use client"

import { ReactNode, useEffect, useState } from "react"
import { IoMdClose } from "react-icons/io"
import clsx from "clsx"

interface AlertProps {
  type?: "error" | "success" | "info"
  message: string | ReactNode
  onClose?: () => void
  duration?: number // ms
}

export default function Alert({ type = "info", message, onClose, duration = 5000 }: AlertProps) {
  const [show, setShow] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false)
      onClose?.()
    }, duration)

    return () => clearTimeout(timer)
  }, [duration, onClose])

  const bgColor =
    type === "error"
      ? "bg-red-50 border-red-400 text-red-700"
      : type === "success"
      ? "bg-green-50 border-green-400 text-green-700"
      : "bg-blue-50 border-blue-400 text-blue-700"

  return (
    <div
      className={clsx(
        "fixed top-5 right-5 flex items-center justify-between max-w-xs p-4 border rounded-xl shadow-lg transition-all duration-300",
        bgColor,
        show ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
      )}
    >
      <div className="flex-1">{message}</div>
      {onClose && (
        <button
          onClick={() => {
            setShow(false)
            onClose()
          }}
          className="ml-4 text-lg font-bold transition hover:text-gray-900"
        >
          <IoMdClose />
        </button>
      )}
    </div>
  )
}
