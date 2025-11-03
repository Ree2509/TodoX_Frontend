import React, { useState } from "react"
import { Check, ChevronsUpDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandGroup,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

import { options } from "@/lib/data"

const DateTimeFilter = ({dateQuery, setDateQuery}) => {
  const [open, setOpen] = useState(false)


  return (
    <div className="mt-3">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            size="lg"
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="w-[200px] justify-between bg-white text-gray-800 border border-gray-300 hover:bg-gray-50 rounded-md shadow-sm font-medium"
          >
            {dateQuery ? options.find((option) => option.value === dateQuery)?.label : options[0].label}
            <ChevronsUpDown className="opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          align="start"
          className="w-[200px] p-0 mt-1 bg-white border border-gray-300 rounded-md shadow-md"
        >
          <Command>
            <CommandList>
              <CommandGroup>
                {options.map((option) => (
                  <CommandItem
                    key={option.value}
                    value={option.value}
                    onSelect={(currentValue) => {
                      setDateQuery(currentValue)
                      setOpen(false)
                    }}
                    className="cursor-pointer hover:bg-gray-100"
                  >
                    <span
                      className={cn(
                        "text-gray-800",
                        dateQuery === option.value && "font-semibold"
                      )}
                    >
                      {option.label}
                    </span>
                    {dateQuery === options.value && (
                      <Check className="ml-auto opacity-100" />
                    )}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  )
}

export default DateTimeFilter
