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
    <header className={classes.root}>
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
              className={classes.address}
              rightSection={<ChevronDown aria-hidden='true' size={14} />}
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
          disabled
          aria-label='История заказов'
          radius='xl'
          size='sm'
          title='История заказов пока недоступна'
        >
          <History aria-hidden='true' />
        </ActionIcon>
        <ActionIcon
          disabled
          aria-label='Профиль'
          radius='xl'
          size='sm'
          title='Профиль пока недоступен'
        >
          <UserRound aria-hidden='true' />
        </ActionIcon>
        <Button
          disabled
          className={classes.login}
          title='Вход пока недоступен'
          variant='brand-light'
        >
          Войти
        </Button>
      </div>
    </header>
  )
}
