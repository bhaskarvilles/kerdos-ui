'use client'
import { Label, NativeSelect, NativeSelectOption } from '@kerdosui/react'
import { NativeSelectOptGroup } from '@kerdosui/react'

export default function NativeSelectDemo() {
  return (
    <div className="grid gap-2">
      <Label htmlFor="native-country">Country</Label>
      <NativeSelect id="native-country" defaultValue="" className="w-[220px]">
        <NativeSelectOption value="" disabled>
          Select a country
        </NativeSelectOption>
        <NativeSelectOptGroup label="Europe">
          <NativeSelectOption value="de">Germany</NativeSelectOption>
          <NativeSelectOption value="fr">France</NativeSelectOption>
        </NativeSelectOptGroup>
        <NativeSelectOptGroup label="Asia">
          <NativeSelectOption value="in">India</NativeSelectOption>
          <NativeSelectOption value="jp">Japan</NativeSelectOption>
        </NativeSelectOptGroup>
      </NativeSelect>
    </div>
  )
}
