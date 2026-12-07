import { ActionIcon, Box, Button, Popover, TextInput } from '@mantine/core'
import { useLocalStorage } from '@mantine/hooks'
import { ChevronDown, History, UserRound } from 'lucide-react'
import { useState } from 'react'

import profileAvatar from '@/assets/profile-avatar.png'

import { Brand } from '../brand'

import classes from './header.module.css'

export function Header() {
  const [address, setAddress] = useLocalStorage({ defaultValue: '', key: 'pizza-delivery-address' })
  const [addressOpened, setAddressOpened] = useState(false)

  return (
    <header className={classes.header}>
      <Box visibleFrom='sm'>
        <Brand />
      </Box>
      <div className={classes.actions}>
        <Popover
          opened={addressOpened}
          position='bottom-start'
          shadow='md'
          onChange={setAddressOpened}
        >
          <Popover.Target>
            <Button
              rightSection={
                <ChevronDown aria-hidden='true' className={classes.addressIcon} size={14} />
              }
              vars={() => ({
                root: {
                  '--button-color': 'var(--color-ghost-foreground)',
                  '--button-hover': 'var(--color-ghost-hover)'
                }
              })}
              className={classes.address}
              variant='subtle'
              onClick={() => setAddressOpened((opened) => !opened)}
            >
              <span className={classes.addressLabel}>{address || 'Укажите адрес доставки'}</span>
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
          className={classes.iconButton}
          radius='xl'
          size='sm'
          title='История заказов пока недоступна'
          variant='default'
          visibleFrom='sm'
        >
          <History aria-hidden='true' />
        </ActionIcon>
        <ActionIcon
          aria-label='Профиль'
          className={classes.iconButton}
          radius='xl'
          size='sm'
          title='Профиль пока недоступен'
          variant='default'
        >
          <UserRound aria-hidden='true' className={classes.profileIcon} />
          <img
            alt=''
            className={classes.profileAvatar}
            height={32}
            src={profileAvatar}
            width={32}
          />
        </ActionIcon>
        <Button
          className={classes.signIn}
          size='md'
          title='Вход пока недоступен'
          variant='light'
          visibleFrom='sm'
        >
          Войти
        </Button>
      </div>
    </header>
  )
}
