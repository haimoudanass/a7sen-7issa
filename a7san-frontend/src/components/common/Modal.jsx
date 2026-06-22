import { Fragment } from 'react'
import { Dialog, Transition } from '@headlessui/react'
import Button from './Button'
import { FiX } from 'react-icons/fi'

export default function Modal({ isOpen, onClose, title, children, size = 'md' }) {
  const sizes = { sm: 'max-w-sm', md: 'max-w-md', lg: 'max-w-lg', xl: 'max-w-xl', full: 'max-w-5xl' }
  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child as={Fragment} enter="ease-out duration-200" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-150" leaveFrom="opacity-100" leaveTo="opacity-0">
          <div className="fixed inset-0 bg-brand-900/40 backdrop-blur-sm" />
        </Transition.Child>
        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <Transition.Child as={Fragment} enter="ease-out duration-200" enterFrom="opacity-0 scale-95" enterTo="opacity-100 scale-100" leave="ease-in duration-150" leaveFrom="opacity-100 scale-100" leaveTo="opacity-0 scale-95">
              <Dialog.Panel className={`w-full ${sizes[size] || sizes.md} transform overflow-hidden rounded-2xl bg-surface-card border border-line shadow-card-hover transition-all`}>
                <div className="flex items-center justify-between px-6 py-4 border-b border-line">
                  <Dialog.Title className="text-base font-bold text-ink pr-4">{title}</Dialog.Title>
                  <button onClick={onClose} className="p-1.5 rounded-lg text-ink-muted hover:bg-brand-50 hover:text-ink transition-colors">
                    <FiX size={20} />
                  </button>
                </div>
                <div className="p-6">{children}</div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  )
}
