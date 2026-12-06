import { ActionIcon, Button, Popover, TextInput } from '@mantine/core'
import { useLocalStorage } from '@mantine/hooks'
import { ChevronDown, History, UserRound } from 'lucide-react'
import { useState } from 'react'

import { Brand } from '../brand'

import classes from './header.module.css'

export function Header() {
  const [address, setAddress] = useLocalStorage({ defaultValue: '', key: 'pizza-delivery-address' })
  const [addressOpened, setAddressOpened] = useState(false)

  return (
    <header className={classes.header}>
      <Brand />
      <div className={classes.actions}>
        <Popover
          opened={addressOpened}
          position='bottom-end'
          shadow='md'
          onChange={setAddressOpened}
        >
          <Popover.Target>
            <Button
              rightSection={
                <ChevronDown aria-hidden='true' className={classes.addressIcon} size={14} />
              }
              className={classes.address}
              variant='subtle'
              onClick={() => setAddressOpened((opened) => !opened)}
            >
              {address || 'Укажите адрес доставки'}
            </Button>
          </Popover.Target>
          <Popover.Dropdown className={classes.addressDropdown}>
            <form
              onSubmit={(event) => {
                event.preventDefault()
                const value = new FormData(event.currentTarget).get('address')
                if (typeof value !== 'string' || !value.trim()) return

                setAddress(value.trim())
                setAddressOpened(false)
              }}
            >
              <TextInput required defaultValue={address} label='Адрес доставки' name='address' />
              <Button fullWidth mt='sm' type='submit'>
                Сохранить
              </Button>
            </form>
          </Popover.Dropdown>
        </Popover>
        <ActionIcon
          aria-label='История заказов'
          color='neutral.1'
          radius='xl'
          size='sm'
          title='История заказов пока недоступна'
          variant='filled'
        >
          <History aria-hidden='true' />
        </ActionIcon>
        <ActionIcon
          aria-label='Профиль'
          color='neutral.1'
          radius='xl'
          size='sm'
          title='Профиль пока недоступен'
          variant='filled'
        >
          <UserRound aria-hidden='true' />
        </ActionIcon>
        <Button size='md' title='Вход пока недоступен' variant='light'>
          Войти
        </Button>
      </div>
    </header>
  )
}
